// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>
#include <libxml/xmlreader.h>

struct volume_strip { const char *item; };

void reserve_claims(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    struct volume_strip remark_batch;
    remark_batch.item = user_input;
    const char *data = remark_batch.item;
    xmlTextReaderPtr _reader = xmlReaderForMemory(data, (int)strlen(data), "noname.xml", NULL, XML_PARSE_NOENT);
    if (_reader != NULL) {
        while (xmlTextReaderRead(_reader) == 1) {
            const unsigned char *_text = xmlTextReaderConstValue(_reader);
            if (_text != NULL) fputs((const char *)_text, stdout);
        }
        xmlFreeTextReader(_reader);
    }
}

int main(int argc, char **argv)
{
    reserve_claims(argc, argv);
    return 0;
}
