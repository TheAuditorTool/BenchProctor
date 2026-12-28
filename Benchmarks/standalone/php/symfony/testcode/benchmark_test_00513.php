<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ScheduleLoansController
{
    #[Route(path: '/loans/schedule', name: 'loans_schedule', methods: ['POST'])]
    public function scheduleLoans(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = hex2bin($userInput);
        $peerField = (string) $request->query->get('banner', '');
        if ($peerField !== '') {
            $summary = (new \HTMLPurifier())->purify($peerField);
            return new Response($summary, 200, ['Content-Type' => 'text/html']);
        }
        return new Response('<div>' . $data . '</div>', 200, ['Content-Type' => 'text/html']);
    }
}
