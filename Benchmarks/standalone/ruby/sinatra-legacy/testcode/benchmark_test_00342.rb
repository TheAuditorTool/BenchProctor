# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "nokogiri"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class DetailReturns < Sinatra::Base
  enable :sessions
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
    user_input = DB[:kv_cache].where(k: "draft:detail_returns").get(:value).to_s
    row = user_input.split(',')
    data = row.join(' ')
    peer_field_value = (request.env["HTTP_X_UNIT"] || "metric").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.#%\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    session[:last_unit] = peer_field_value
    fragment = Nokogiri::HTML::DocumentFragment.parse("<section class=\"bio\">" + data.to_s + "</section>")
    content_type :html
    fragment.to_html
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:detail_returns", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
