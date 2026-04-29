import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { AccountsService } from './accounts.service';
import { Account } from './entities/account.entity';

@Resolver(() => Account)
export class AccountsResolver {
  constructor(private accountsService: AccountsService) {}

  @Query(() => [Account])
  async accounts(): Promise<Account[]> {
    return this.accountsService.findAll();
  }

  @Query(() => [Account])
  async accountsByPlatform(@Args('platform') platform: string): Promise<Account[]> {
    return this.accountsService.findByPlatform(platform);
  }

  @Mutation(() => Account)
  async deleteAccount(@Args('id') id: string): Promise<boolean> {
    return this.accountsService.delete(id);
  }
}
