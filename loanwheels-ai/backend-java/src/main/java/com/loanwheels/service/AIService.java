package com.loanwheels.service;

import com.loanwheels.model.LoanApplication;
import com.loanwheels.repository.LoanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.HashMap;
import java.util.Map;

@Service
public class AIService {

    @Value("${gemini.api.key}")
    private String apiKey;

    private final String GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=";

    @Autowired
    private RestTemplate restTemplate;

    public String getLoanEligibility(Map<String, Object> userData) {
        String url = GEMINI_URL + apiKey;
        
        Map<String, Object> request = new HashMap<>();
        // Construct the prompt for Gemini
        String prompt = String.format(
            "Analyze loan eligibility. Income: %s, Loan: %s, Credit Score: %s. Return JSON with 'score' and 'reasoning'.",
            userData.get("income"), userData.get("loanAmount"), userData.get("creditScore")
        );
        
        // This is a simplified call; you'd structure the JSON body based on Google AI SDK docs
        return restTemplate.postForObject(url, request, String.class);
    }
}
