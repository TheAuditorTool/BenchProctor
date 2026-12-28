<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CreateVendorsController
{
    public function createVendors(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($fragment) => $fragment !== null))[0];
        $peerField = (string) $request->query->get('tag', 'general');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#~\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_tag', $peerField);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse('/var/app/data/' . (string)$data);
    }
}
