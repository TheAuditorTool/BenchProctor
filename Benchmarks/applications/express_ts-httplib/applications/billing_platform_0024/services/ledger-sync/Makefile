CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = archive_digest.cpp collect_threshold.cpp export_record.cpp ledger_post.cpp merge_dunning.cpp render_invoice.cpp server_main.cpp summarize_index.cpp
TARGET  = ledger_post

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
