import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JobsService } from './jobs.service';
import { CreateJobDto } from './dto/create-job.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@ApiTags('jobs')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('jobs')
export class JobsController {
  constructor(private readonly jobs: JobsService) {}

  @Get()
  @ApiOperation({ summary: 'List open jobs (any authenticated user)' })
  findAll() {
    return this.jobs.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get job by id' })
  findOne(@Param('id') id: string) {
    return this.jobs.findOne(id);
  }

  @Post()
  @Roles('HR')
  @ApiOperation({ summary: 'Create a job posting (HR only)' })
  create(@Body() dto: CreateJobDto, @Req() req: any) {
    return this.jobs.create(dto, req.user.userId);
  }
}