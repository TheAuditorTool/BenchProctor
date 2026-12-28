<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class UnlockMilestonesController
{
    public function unlockMilestones(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = "{$userInput}";
        $peerField = (string) $request->headers->get('X-Label', 'standard');
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $noticePanel = Validation::createValidator()->validate($data, [new Assert\Regex(['pattern' => '#^[a-zA-Z0-9_.%]+$#D'])]);
        if (count($noticePanel) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        system('ping -c 1 -- ' . (string)$data);
        return new JsonResponse(["label" => $peerField, "committed" => true]);
    }
}
