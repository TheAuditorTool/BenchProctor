# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sanitize"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class TransferMilestones < Sinatra::Base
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
  post Mustermann.new("/milestones/transfer") do
    user_input = DB[:kv_cache].where(k: "draft:transfer_milestones").get(:value).to_s
    section = lambda do |paragraph_line|
      paragraph_line.to_s.strip
    end
    data = section.call(user_input)
    peer_field_value = (request.env["HTTP_X_VIEW"] || "created").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    session[:last_view] = peer_field_value
    processed = Sanitize.fragment(data, Sanitize::Config::BASIC)
    content_type :html
    stream do |out|
      out << "<div>" + processed + "</div>"
    end
  end

  post Mustermann.new("/milestones/transfer/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:transfer_milestones", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
