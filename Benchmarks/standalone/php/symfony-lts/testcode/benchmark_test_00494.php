<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;

class PrioritizeAppointmentsController
{
    public function prioritizeAppointments(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse('/var/app/data/' . (string)$data);
    }
}
