# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ArchiveShipmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def archive_shipments
    user_input = params[:id].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    block = { payload: user_input.to_s }
    data = block.fetch(:payload)
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    File.write("/var/uploads/" + data, "data")
    render json: { status: "ok" }
  end
end
