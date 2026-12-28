# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "rexml/document"

class PriceDispatches < Sinatra::Base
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
  post Mustermann.new("/dispatches/price/*id") do
    user_input = params[:id].to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    slot_line = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    directory = REXML::Document.new(File.read("/var/app/data/users.xml"))
    account = REXML::XPath.first(directory, "//user[@name='" + slot_line.to_s + "']")
    content_type :json
    JSON.generate({ found: !account.nil? })
  end
end
