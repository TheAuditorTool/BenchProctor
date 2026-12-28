# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "nokogiri"

class ResumeTrainings < Sinatra::Base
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
  post "/trainings/resume" do
    user_input = request.env["HTTP_ACCEPT"].to_s
    page = -> { user_input.to_s.strip }
    data = page.call
    peer_field_value = (request.env["HTTP_X_VERBOSE"] || "no").to_s
    entry_slip = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    query = Nokogiri::XML::XPathContext.new(directory)
    roles = query.evaluate("//user[@name='" + data.to_s + "']/role")
    content_type :json
    JSON.generate({ verbose: entry_slip, roles: roles.map(&:text) })
  end
end
