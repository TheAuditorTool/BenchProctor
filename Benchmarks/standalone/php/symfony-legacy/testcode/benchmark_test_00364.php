<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'tasks_', path: '/tasks')]
class DuplicateTasksController
{
    #[Route('/duplicate', methods: ['POST'])]
    public function duplicateTasks(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $outline): string => strtoupper($outline[0]), (string) $userInput);
        $passageField = random_bytes(16);
        $record = new \phpseclib3\Crypt\RC4();
        $record->setKey(hash_hmac('sha256', $passageField, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $passageField . $record->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
