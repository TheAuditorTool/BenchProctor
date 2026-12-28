# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReopenChannelsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_channels
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    row = []
    user_input.to_s.split(',', -1).each { |page_line| row << page_line.strip }
    data = row.join(',')
    peer_field_value = (request.query_parameters[:logo] || "https://cdn.railscdn.org/logo.png").to_s
    clause = URI.parse(peer_field_value.to_s) rescue nil
    note = clause.is_a?(URI::HTTP) ? "#{clause.scheme}://#{clause.host}:#{clause.port}" : ""
    unless note.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && clause.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    session[:last_logo] = peer_field_value
    head :see_other, location: data
  end
end
