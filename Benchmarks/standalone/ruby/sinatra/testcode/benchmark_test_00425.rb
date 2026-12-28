# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "rexml/document"

class ReconcileRentals < Sinatra::Base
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
  post "/rentals/reconcile" do
    user_input = request.cookies["session_token"].to_s
    data = user_input.to_s[/\A(.*)\z/m, 1]
    peer_field_value = (request.env["HTTP_X_REGION"] || "north").to_s
    sheet = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9 _.%~\-]+\z/) }
    unless sheet.call(value: peer_field_value.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    part_row = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    directory = REXML::Document.new(File.read("/var/app/data/users.xml"))
    account = REXML::XPath.first(directory, "//user[@name='" + part_row.to_s + "']")
    content_type :json
    JSON.generate({ region: peer_field_value, found: !account.nil? })
  end
end
