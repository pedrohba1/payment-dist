pragma solidity ^0.8.0;

import "forge-std/Test.sol";
import "../TokenDistributor.sol";


contract MockERC20 {
    string public name;
    string public symbol;
    uint256 public totalSupply;
    mapping(address => uint256) public balances;

    constructor(string memory _name, string memory _symbol, uint256 _totalSupply) {
        name = _name;
        symbol = _symbol;
        totalSupply = _totalSupply;
        balances[msg.sender] = _totalSupply; // Assign the total supply to the deployer
    }

    function transfer(address recipient, uint256 amount) public returns (bool) {
        require(balances[msg.sender] >= amount, "Not enough balance");
        balances[msg.sender] -= amount;
        balances[recipient] += amount;
        return true;
    }

    function balanceOf(address account) public view returns (uint256) {
        return balances[account];
    }
}

contract TokenDistributorTest is Test {
    TokenDistributor tokenDistributor;
    MockERC20 mockToken;

    function setUp() public {
        tokenDistributor = new TokenDistributor();
        mockToken = new MockERC20("Mock Token", "MTK", 1000 * 10 ** 18);
        // Transfer some tokens to the TokenDistributor for distribution
        mockToken.transfer(address(tokenDistributor), 1000 * 10 ** 18);
    }

    function testDistributeTokens() public {
            address recipient1 = address(0x1);
            address recipient2 = address(0x2);
            address recipient3 = address(0x3);

            address[] memory recipients = new address[](3);
            uint256[] memory amounts = new uint256[](3);

            recipients[0] = recipient1;
            amounts[0] = 200 * 10 ** 18;

            recipients[1] = recipient2;
            amounts[1] = 300 * 10 ** 18;

            recipients[2] = recipient3;
            amounts[2] = 500 * 10 ** 18;

            // Distribute tokens
            tokenDistributor.distributeTokens(address(mockToken), recipients, amounts);

            assertEq(mockToken.balanceOf(recipient1), 200 * 10 ** 18, "Recipient 1 should receive 200 tokens");
            assertEq(mockToken.balanceOf(recipient2), 300 * 10 ** 18, "Recipient 2 should receive 300 tokens");
            assertEq(mockToken.balanceOf(recipient3), 500 * 10 ** 18, "Recipient 3 should receive 500 tokens");
        }

    function testDistributeTokensMismatch() public {
        address[] memory recipients = new address[](2);
        uint256[] memory amounts = new uint256[](3); // Intentional mismatch

        recipients[0] = address(0x1);
        amounts[0] = 200 * 10 ** 18;

        // Expecting an error due to length mismatch
        vm.expectRevert();
        tokenDistributor.distributeTokens(address(mockToken), recipients, amounts);
    }

    // Mock ERC20 token for testing
}
