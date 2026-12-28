<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/payouts/extend', methods: ['POST'])]
class ExtendPayoutsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $element = str_replace('../', '', (string) $data);
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse('/var/app/data/' . (string)$element);
    }
}
