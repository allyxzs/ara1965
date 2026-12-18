.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1965 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1965 demo
grafico:
	./bin/ara1965 grafico assets/grafico.svg
serve:
	./bin/ara1965 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1965 grafico /tmp/ara1965-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1965-grafico-check.svg
	./bin/ara1965 demo > /dev/null
	./bin/ara1965 salsa exemplo/salsa.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
