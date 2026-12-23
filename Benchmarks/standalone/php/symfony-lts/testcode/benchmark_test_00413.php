<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReassignCoursesController
{
    public function reassignCourses(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->headers->get('X-Ratio', '0.5');
        $section = (float)$peerField;
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$data . "\n", FILE_APPEND);
        return new JsonResponse(["ratio" => $section, "committed" => true]);
    }
}
