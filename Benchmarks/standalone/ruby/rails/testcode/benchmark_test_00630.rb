# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "socket"

class DetailInstallmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def detail_installments
    user_input = (params[:item] || {})[:value].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    peer_field_value = (request.headers["X-Manual"] || "https://cdn.railscdn.org/manual.pdf").to_s
    fragment = URI.parse(peer_field_value.to_s) rescue nil
    subject_field = fragment.is_a?(URI::HTTP) ? "#{fragment.scheme}://#{fragment.host}:#{fragment.port}" : ""
    unless subject_field.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && fragment.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    clause_batch = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    quote_piece = clause_batch.fetch(user_input.to_s, "https://api.intra.net/health")
    sent = UDPSocket.open { |socket| socket.send("export.ready:1|c", 0, URI.parse(quote_piece.to_s).host, 8125) }
    render json: { manual: peer_field_value, sent: sent }
  end
end
