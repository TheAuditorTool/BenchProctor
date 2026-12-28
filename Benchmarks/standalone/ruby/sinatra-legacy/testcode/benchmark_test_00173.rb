# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "nokogiri"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class MergeRewards < Sinatra::Base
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
  post "/" do
    user_input = DB[:kv_cache].where(k: "draft:merge_rewards").get(:value).to_s
    data = user_input ? user_input : ''
    processed = data.to_s.gsub("<script", "&lt;script")
    fragment = Nokogiri::HTML::DocumentFragment.parse("<section class=\"bio\">" + processed.to_s + "</section>")
    content_type :html
    fragment.to_html
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:merge_rewards", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
