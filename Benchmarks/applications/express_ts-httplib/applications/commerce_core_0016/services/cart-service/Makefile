CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lhiredis -lpq -pthread
SOURCES = annotate_manifest.cpp cart_update.cpp collect_snapshot.cpp fetch_config.cpp httplib_impl.cpp merge_summary.cpp normalize_config.cpp rotate_index.cpp server_main.cpp
TARGET  = cart_update

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
