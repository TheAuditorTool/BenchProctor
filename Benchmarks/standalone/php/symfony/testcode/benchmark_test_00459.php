<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class BatchTripsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $peerField = (string) $request->query->get('ratio', '0.5');
        $strip = (float)$peerField;
        $request->getSession()->set('last_ratio', $strip);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$userInput)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$userInput . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
