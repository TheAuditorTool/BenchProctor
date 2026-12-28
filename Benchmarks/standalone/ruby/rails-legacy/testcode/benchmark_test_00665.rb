# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "net/http"

class BatchPeriodsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_periods
    user_input = request.referer.to_s
    ActiveModel::Type::String.new.cast(user_input)
    heading = user_input.split(',')
    data = heading.join(' ')
    peer_field_value = (request.query_parameters[:logo] || "https://cdn.railscdn.org/logo.png").to_s
    paragraph_strip = URI.parse(peer_field_value.to_s) rescue nil
    draft = paragraph_strip.is_a?(URI::HTTP) ? "#{paragraph_strip.scheme}://#{paragraph_strip.host}:#{paragraph_strip.port}" : ""
    unless draft.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && paragraph_strip.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    uri = URI(data.to_s)
    probe = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https", open_timeout: 5, read_timeout: 5) { |http| http.head(uri.request_uri) }
    render json: { logo: peer_field_value, reachable: probe.is_a?(Net::HTTPSuccess) }
  end
end
