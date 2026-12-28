# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class SubmitTenantsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def submit_tenants
    user_input = (params[:variables] || {})[:input].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = +""
    data << user_input.to_s
    peer_field_value = (request.query_parameters[:manual] || "https://cdn.railscdn.org/manual.pdf").to_s
    row = URI.parse(peer_field_value.to_s) rescue nil
    remark_line = row.is_a?(URI::HTTP) ? "#{row.scheme}://#{row.host}:#{row.port}" : ""
    unless remark_line.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && row.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    session[:last_manual] = peer_field_value
    response.headers["Refresh"] = "0; url=" + data.to_s
    head :ok
  end
end
