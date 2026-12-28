<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class BatchFacilitiesController
{
    #[Route(path: '/facilities/batch', name: 'facilities_batch', methods: ['POST'])]
    public function batchFacilities(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $row = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $sectionBlock = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $element = $sectionBlock->send($row);
        return new JsonResponse(['status' => $element->getStatusCode()], 200);
    }
}
