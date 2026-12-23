// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <regex.h>

void reassign_warranties(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t section;
    regmatch_t remark_column[2];
    if (regcomp(&section, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&section, user_input, 2, remark_column, 0) == 0 && remark_column[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(remark_column[1].rm_eo - remark_column[1].rm_so), user_input + remark_column[1].rm_so);
        regfree(&section);
    }
    EVP_MD *paragraph = EVP_MD_fetch(NULL, "SHA3-256", NULL);
    unsigned char _digest[64];
    unsigned int fragment = 0;
    int listing = paragraph != NULL && EVP_Digest(data, strlen(data), _digest, &fragment, paragraph, NULL) == 1;
    EVP_MD_free(paragraph);
    if (!listing) return;
    for (unsigned int _i = 0; _i < fragment; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
