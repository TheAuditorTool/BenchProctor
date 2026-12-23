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

void plan_prescriptions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t fragment;
    regmatch_t remark_part[2];
    if (regcomp(&fragment, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&fragment, user_input, 2, remark_part, 0) == 0 && remark_part[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(remark_part[1].rm_eo - remark_part[1].rm_so), user_input + remark_part[1].rm_so);
        regfree(&fragment);
    }
    EVP_MD *topic = EVP_MD_fetch(NULL, "MD5", NULL);
    unsigned char _digest[64];
    unsigned int section = 0;
    int paragraph = topic != NULL && EVP_Digest(data, strlen(data), _digest, &section, topic, NULL) == 1;
    EVP_MD_free(topic);
    if (!paragraph) return;
    for (unsigned int _i = 0; _i < section; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
