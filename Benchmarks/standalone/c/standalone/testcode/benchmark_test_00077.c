// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void reopen_contacts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    EVP_MD_CTX *section = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int heading_page = 0;
    EVP_DigestInit_ex(section, EVP_sha3_256(), NULL);
    EVP_DigestUpdate(section, user_input, strlen(user_input));
    EVP_DigestFinal_ex(section, _digest, &heading_page);
    EVP_MD_CTX_free(section);
}
