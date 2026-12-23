# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"
require "open-uri"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ConfirmTerms < Sinatra::Base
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
  post Mustermann.new("/terms/confirm") do
    user_input = DB[:kv_cache].where(k: "draft:confirm_terms").get(:value).to_s
    panel = user_input.to_s.split(',', -1)
    section_group = []
    section_group << panel.shift.strip until panel.empty?
    data = section_group.join(',')
    outline = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    URI.open(outline, redirect: false).read
    content_type :json
    JSON.generate({ status: "ok" })
  end

  post Mustermann.new("/terms/confirm/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:confirm_terms", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
