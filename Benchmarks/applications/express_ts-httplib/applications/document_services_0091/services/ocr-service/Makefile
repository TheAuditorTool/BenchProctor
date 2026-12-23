CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lsqlite3 -lxml2 -pthread
SOURCES = app_db.cpp audit_summary.cpp fetch_manifest.cpp format_conversion.cpp format_header.cpp normalize_digest.cpp ocr_extract.cpp reconcile_checkpoint.cpp render_batch.cpp server_main.cpp
TARGET  = ocr_extract

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
