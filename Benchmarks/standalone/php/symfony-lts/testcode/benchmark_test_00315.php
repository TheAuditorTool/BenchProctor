<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

#[Route('/prescriptions/show', methods: ['POST'])]
class ShowPrescriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $item): string => strtoupper($item[0]), (string) $userInput);
        $peerField = (string) $request->query->get('region', 'north');
        $noteStack = Validation::createValidator()->validate($peerField, [new Assert\Regex(['pattern' => '#^[a-zA-Z0-9_.%]+$#D'])]);
        if (count($noteStack) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_region', $peerField);
        $sentence = escapeshellarg((string)$data);
        $chunk = popen('whois -- ' . (string)$sentence, 'r');
        $memo = stream_get_contents($chunk);
        pclose($chunk);
        return new JsonResponse(['record' => $memo], 200);
    }
}
