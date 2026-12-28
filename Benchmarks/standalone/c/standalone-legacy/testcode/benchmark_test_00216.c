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

void tally_menus(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long sentence = 0;
    const char *detail_lot = getenv("CONTENT_LENGTH");
    if (detail_lot != NULL) sentence = strtol(detail_lot, NULL, 10);
    if (sentence > 0) {
        size_t sample = (size_t)sentence < sizeof(user_input_buf) - 1 ? (size_t)sentence : sizeof(user_input_buf) - 1;
        size_t title = fread(user_input_buf, 1, sample, stdin);
        user_input_buf[title] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t heading;
    regmatch_t paragraph_stack[2];
    if (regcomp(&heading, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&heading, user_input, 2, paragraph_stack, 0) == 0 && paragraph_stack[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(paragraph_stack[1].rm_eo - paragraph_stack[1].rm_so), user_input + paragraph_stack[1].rm_so);
        regfree(&heading);
    }
    EVP_MD_CTX *cell = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int panel = 0;
    EVP_DigestInit_ex(cell, EVP_sha3_256(), NULL);
    EVP_DigestUpdate(cell, data, strlen(data));
    EVP_DigestFinal_ex(cell, _digest, &panel);
    EVP_MD_CTX_free(cell);
    for (unsigned int _i = 0; _i < panel; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    tally_menus(argc, argv);
    return 0;
}
