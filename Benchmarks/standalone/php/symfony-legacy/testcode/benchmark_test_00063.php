<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'surveys_', path: '/surveys')]
class SummarizeSurveysController
{
    #[Route('/summarize', methods: ['POST'])]
    public function summarizeSurveys(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $sentence = explode(',', $userInput);
        $data = implode(' ', $sentence);
        $processed = str_ireplace(['<script>', '</script>'], '', (string) $data);
        return new Response('<div>' . $processed . '</div>', 200, ['Content-Type' => 'text/html']);
    }
}
