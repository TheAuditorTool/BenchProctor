# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"
require "rexml/document"

class UnlockPlansController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def unlock_plans
    user_input = cookies[:session_token].to_s
    data = Base64.decode64(user_input)
    peer_field_value = (request.headers["X-Expanded"] || "no").to_s
    chunk = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    section_column = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    directory = REXML::Document.new(File.read("/var/app/data/users.xml"))
    account = REXML::XPath.first(directory, "//user[@name='" + section_column.to_s + "']")
    render json: { expanded: chunk, found: !account.nil? }
  end
end
