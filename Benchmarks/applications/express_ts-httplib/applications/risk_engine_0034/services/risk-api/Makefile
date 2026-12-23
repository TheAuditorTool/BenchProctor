CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = enrich_screening.cpp normalize_batch.cpp normalize_ledger.cpp prune_digest.cpp risk_score.cpp server_main.cpp summarize_batch.cpp summarize_snapshot.cpp
TARGET  = risk_score

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
