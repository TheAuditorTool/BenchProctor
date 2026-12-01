CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lhiredis -lsqlite3 -pthread
SOURCES = annotate_receipt.cpp app_db.cpp fetch_rendition.cpp httplib_impl.cpp merge_batch.cpp normalize_config.cpp prune_batch.cpp rotate_index.cpp server_main.cpp watermark_apply.cpp
TARGET  = watermark_apply

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
