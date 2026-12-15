CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_window.cpp collect_header.cpp fetch_dispute.cpp load_digest.cpp prune_index.cpp render_header.cpp resolve_manifest.cpp server_main.cpp wallet_credit.cpp
TARGET  = wallet_credit

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
