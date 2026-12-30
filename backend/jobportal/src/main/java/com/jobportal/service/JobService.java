package com.jobportal.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.jobportal.entity.Job;
import com.jobportal.repository.JobRepository;

@Service
public class JobService {

    private final JobRepository jobRepository;

    public JobService(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    public Job addJob(Job job) {
        return jobRepository.save(job);
    }

    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    public Job updateJob(Long id, Job job) {
        Optional<Job> existingJob = jobRepository.findById(id);

        if (existingJob.isPresent()) {
            Job oldJob = existingJob.get();

            oldJob.setTitle(job.getTitle());
            oldJob.setCompany(job.getCompany());
            oldJob.setLocation(job.getLocation());
            oldJob.setDescription(job.getDescription());
            oldJob.setSkills(job.getSkills());
            oldJob.setSalary(job.getSalary());

            return jobRepository.save(oldJob);
        }

        return null;
    }

    public void deleteJob(Long id) {
        jobRepository.deleteById(id);
    }
}