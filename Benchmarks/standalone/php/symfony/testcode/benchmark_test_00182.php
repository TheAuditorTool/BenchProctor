<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class EstimateSegmentsController
{
    #[Route(path: '/segments/estimate', name: 'segments_estimate', methods: ['POST'])]
    public function estimateSegments(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $subject);
        $data = $subject[1];
        $peerField = (string) $request->query->get('weight', '2');
        $peerProcessed = (float)$peerField;
        $request->getSession()->set('last_weight', $peerProcessed);
        $result = eval('return ' . (string)$data . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}
