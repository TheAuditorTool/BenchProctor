# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "rexml/document"

class SummarizeRewardsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def summarize_rewards
    user_input = request.headers["X-Forwarded-Host"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    row = user_input.to_s.split(',', -1)
    portion_panel = []
    portion_panel << row.shift.strip until row.empty?
    data = portion_panel.join(',')
    unless data =~ /\A[\w\s'.=-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    directory = REXML::Document.new(File.read("/var/app/data/users.xml"))
    account = REXML::XPath.first(directory, "//user[@name='" + data.to_s + "']")
    render json: { found: !account.nil? }
  end
end
