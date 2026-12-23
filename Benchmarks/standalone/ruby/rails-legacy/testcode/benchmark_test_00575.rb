# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "fileutils"

class ReopenWarehousesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_warehouses
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    { value: user_input } => { value: data }
    peer_field_value = (request.query_parameters[:order] || "asc").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    notice = "/var/app/data/" + File.basename(data)
    FileUtils.cp(notice.to_s, "/var/app/archive/" + File.basename(notice.to_s))
    render json: { order: peer_field_value, archived: true }
  end
end
