.PHONY: help serve build clean new new-submission check

help:
	@echo "serve          - run the dev server with drafts/future content visible"
	@echo "build          - production build to public/ (minified, fingerprinted assets)"
	@echo "check          - build and fail on any template/config error, without writing public/"
	@echo "new            - new exhibit page: make new NAME=corner-grocery"
	@echo "new-submission - new Neighbor Corner item: make new-submission NAME=house-on-elm-street"
	@echo "clean          - remove generated output (public/, resources/_gen, build lock)"

serve:
	hugo server -D --navigateToChanged

build: clean
	hugo --minify

check:
	hugo --minify --destination /tmp/lynnhaven-check --cleanDestinationDir

new:
	@if [ -z "$(NAME)" ]; then echo "usage: make new NAME=slug"; exit 1; fi
	hugo new content exhibits/$(NAME).md

new-submission:
	@if [ -z "$(NAME)" ]; then echo "usage: make new-submission NAME=slug"; exit 1; fi
	hugo new content neighbor-corner/$(NAME).md

clean:
	rm -rf public resources/_gen .hugo_build.lock

preview :
	@echo "Serving the preview site ..."
	hugo serve --buildDrafts --buildFuture --disableFastRender --port=54321
