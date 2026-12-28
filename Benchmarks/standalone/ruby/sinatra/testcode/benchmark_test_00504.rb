# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "rexml/document"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ReassignProjects < Sinatra::Base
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
  post "/projects/reassign" do
    user_input = DB[:kv_cache].where(k: "draft:reassign_projects").get(:value).to_s
    memo_line = []
    user_input.to_s.split(',', -1).each { |extent_unit| memo_line << extent_unit.strip }
    data = memo_line.join(',')
    peer_field_value = (params[:expanded] || "no").to_s
    quote_block = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    directory = REXML::Document.new(File.read("/var/app/data/users.xml"))
    account = REXML::XPath.first(directory, "//user[@name='" + data.to_s + "']")
    content_type :json
    JSON.generate({ expanded: quote_block, found: !account.nil? })
  end

  post "/projects/reassign/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:reassign_projects", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
