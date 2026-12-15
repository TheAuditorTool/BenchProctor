# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sanitize"
require "nokogiri"

class SummarizeAssets < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post Mustermann.new("/assets/summarize/*id") do
    user_input = params[:id].to_s
    data = "%s" % user_input
    caption = params[:caption].to_s
    unless caption.empty?
      content_type :html
      halt Sanitize.fragment(caption, Sanitize::Config::BASIC)
    end
    fragment = Nokogiri::HTML::DocumentFragment.parse("<section class=\"bio\">" + data.to_s + "</section>")
    content_type :html
    fragment.to_html
  end
end
