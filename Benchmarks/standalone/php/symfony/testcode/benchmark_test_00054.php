<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class SuspendPickupsController
{
    #[Route(path: '/pickups/suspend', name: 'pickups_suspend', methods: ['POST'])]
    public function suspendPickups(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->query->get('tag', 'general');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $sentence = Validation::createValidator()->validate($userInput, [new Assert\Regex(pattern: '#^[a-zA-Z0-9 _.\\#%]+$#D')]);
        if (count($sentence) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$userInput, 'active'], ',', '"', '');
        fclose($export);
        return new JsonResponse(['tag' => $peerField, 'exported' => true], 200);
    }
}
