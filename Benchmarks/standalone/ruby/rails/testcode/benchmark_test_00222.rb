# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class UnlockProposalsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def unlock_proposals
    user_input = request.query_parameters[:q].to_s
    data = [user_input].pack("H*").force_encoding("UTF-8") rescue user_input
    peer_field_value = (request.headers["X-Template"] || "index.html").to_s
    peer_checked_path = "/var/app/data/" + File.basename(peer_field_value)
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    File.write("/var/uploads/" + data, "data")
    render json: { status: "ok", template: File.file?(peer_checked_path) }
  end
end
