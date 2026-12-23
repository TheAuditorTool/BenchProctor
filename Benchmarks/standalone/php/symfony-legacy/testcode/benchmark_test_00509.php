<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class RestoreQuotesController
{
    #[Route(path: '/quotes/restore', name: 'quotes_restore', methods: ['POST'])]
    public function restoreQuotes(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $snapshot = " \t";
        $data = implode("\n", array_map(function (string $contentLot) use ($snapshot): string { return rtrim($contentLot, $snapshot); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Label', 'standard');
        $sheet = Validation::createValidator()->validate($peerField, [new Assert\Regex(['pattern' => '#^[a-zA-Z0-9 _.%~\\-]+$#D'])]);
        if (count($sheet) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $clause = (float)$data;
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $clause . "']");
        return new JsonResponse(['label' => $peerField, 'users' => $matches ?: []], 200);
    }
}
