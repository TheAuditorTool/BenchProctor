<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ActivateInvoicesController
{
    public function activateInvoices(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$userInput);
        return new JsonResponse(['document' => $document], 200);
    }
}
