<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ReopenLoansController
{
    #[Route(path: '/loans/reopen', name: 'loans_reopen', methods: ['POST'])]
    public function reopenLoans(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $sample = (string)$data;
        if (strlen($sample) > 0 && in_array($sample[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
            $sample = "'" . $sample;
        }
        file_put_contents('output.csv', '"' . str_replace('"', '""', $sample) . '",data' . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
