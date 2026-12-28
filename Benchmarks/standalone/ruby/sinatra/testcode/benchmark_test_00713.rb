# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "rexml/document"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RateTransfers < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:rate_transfers").get(:value).to_s
    clause = []
    user_input.to_s.split(',', -1).each { |subject_line| clause << subject_line.strip }
    data = clause.join(',')
    peer_field_value = (params[:expanded] || "no").to_s
    cell = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    directory = REXML::Document.new(File.read("/var/app/data/users.xml"))
    account = REXML::XPath.first(directory, "//user[@name='" + data.to_s + "']")
    content_type :json
    JSON.generate({ expanded: cell, found: !account.nil? })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:rate_transfers", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
