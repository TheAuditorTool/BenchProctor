CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_record.cpp collect_receipt.cpp collect_threshold.cpp document_upload.cpp export_manifest.cpp format_summary.cpp rotate_record.cpp server_main.cpp
TARGET  = document_upload

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
