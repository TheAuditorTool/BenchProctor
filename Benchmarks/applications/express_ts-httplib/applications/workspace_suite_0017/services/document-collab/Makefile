CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = archive_bundle.cpp document_edit.cpp load_ledger.cpp normalize_batch.cpp prune_bundle.cpp publish_manifest.cpp rotate_report.cpp server_main.cpp summarize_bundle.cpp
TARGET  = document_edit

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
