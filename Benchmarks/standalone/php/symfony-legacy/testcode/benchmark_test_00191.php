<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class LockBudgetsController
{
    #[Route(path: '/budgets/lock', name: 'budgets_lock', methods: ['POST'])]
    public function lockBudgets(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $text = " \t";
        $data = implode("\n", array_map(function (string $noteGroup) use ($text): string { return rtrim($noteGroup, $text); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Label', 'standard');
        $topic = Validation::createValidator()->validate($peerField, [new Assert\Regex(['pattern' => '#^[a-zA-Z0-9 _.%~\\-]+$#D'])]);
        if (count($topic) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $data . "']");
        return new JsonResponse(['label' => $peerField, 'users' => $matches ?: []], 200);
    }
}
