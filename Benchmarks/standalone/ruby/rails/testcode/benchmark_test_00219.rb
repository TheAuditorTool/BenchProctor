# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class CloseBidsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_bids
    user_input = request.headers["X-Custom-Header"].to_s
    data = user_input.to_s[/\A(.*)\z/m, 1]
    peer_field_value = request.query_parameters[:hidden].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      render json: { error: "forbidden" }, status: 403
      return
    end
    session[:last_hidden] = !peer_field_value.empty?
    document_id = data.to_i
    document_path = "/var/app/documents/" + document_id.to_s + ".pdf"
    unless File.file?(document_path)
      render json: { error: "not found" }, status: 404
      return
    end
    send_file(document_path, type: "application/pdf")
  end
end
