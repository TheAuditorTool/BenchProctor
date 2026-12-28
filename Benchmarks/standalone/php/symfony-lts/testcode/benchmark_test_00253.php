<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ConfirmJobsController
{
    #[Route(path: '/jobs/confirm', name: 'jobs_confirm', methods: ['POST'])]
    public function confirmJobs(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->headers->get('X-Next', 'home');
        $element = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $noticeItem = $element[(string) $peerField] ?? '/';
        $request->getSession()->set('last_next', $noticeItem);
        $response = new Response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$data);
        return $response;
    }
}
