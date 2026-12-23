# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "stringio"

class DuplicateVisits < Sinatra::Base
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
  post "/visits/duplicate" do
    user_input = params[:field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    block = ->(detail_batch) { detail_batch.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = block.call(user_input)
    processed = data.to_s.gsub("<script", "&lt;script")
    page = StringIO.new
    page.write("<section class=\"bio\">", processed.to_s, "</section>")
    content_type :html
    page.string
  end
end
