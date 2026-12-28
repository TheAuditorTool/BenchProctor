<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SubmitMilestonesController
{
    public function submitMilestones(Request $request)
    {
        $userInput = (string) $request->getUser();
        $data = "{$userInput}";
        $peerField = (string) $request->query->get('verbose', 'no');
        $element = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $data . "']");
        return new JsonResponse(['verbose' => $element, 'users' => $matches ?: []], 200);
    }
}
