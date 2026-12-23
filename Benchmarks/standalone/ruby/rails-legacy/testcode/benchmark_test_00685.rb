# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "rexml/document"

class UnlockAgreementsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def unlock_agreements
    user_input = request.user_agent.to_s
    data, = user_input.to_s.partition("\0")
    unless data =~ /\A[a-zA-Z0-9 _.%~\-]+/
      render json: { error: "invalid" }, status: 400
      return
    end
    directory = REXML::Document.new(File.read("/var/app/data/users.xml"))
    account = REXML::XPath.first(directory, "//user[@name='" + data.to_s + "']")
    render json: { found: !account.nil? }
  end
end
