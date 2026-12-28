<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class CancelDeliveriesController
{
    #[Route(path: '/deliveries/cancel', name: 'deliveries_cancel', methods: ['POST'])]
    public function cancelDeliveries(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $peerField = (string) $request->query->get('region', 'north');
        $note = Validation::createValidator()->validate($peerField, [new Assert\Regex(pattern: '#^[a-zA-Z0-9_.%]+$#D')]);
        if (count($note) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_region', $peerField);
        $pageLine = popen('whois -- ' . (string)$data, 'r');
        $sample = stream_get_contents($pageLine);
        pclose($pageLine);
        return new JsonResponse(['record' => $sample], 200);
    }
}
